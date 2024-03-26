import * as echarts from 'echarts';


export default {
    init(el) {
        this.$el = el
    },
    show: function (dataArr) {
        // 一开始要关闭点击事件 否则点击事件会触发多次
        echarts.init(this.$el).off('click')
        const option = getPie3D(dataArr, 0);// 可做为调整内环大小 0为实心圆饼图，大于0 小于1 为圆环
        echarts.init(this.$el).clear()
        // 是否显示 Label和labelLine
        let showLabel = false
        dataArr.map(t => {
            // 但凡有一个数据大于0 就显示
            if (t.value > 0) {
                showLabel = true
                return
            }
        })

        if (showLabel) {
            option.series.push({
                name: 'pie2d',
                type: 'pie',
                // silent: true,
                backgroundColor: 'transparent',



                label: {
                    show: showLabel,
                    formatter: function (val) {
                        return '{name|' + val.data.name + '}' + '\n' + '{value|' + val.data.value + '次 ' + val.percent + '%}'
                    },
                    lineHeight: 22,
                    padding: [0, -18],
                    rich: {
                        name: {
                            fontSize: 14,
                            color: '#fff',
                        },
                        value: {
                            fontSize: 10,
                            color: '#b1c9e9',
                        },
                        icon: {
                            fontSize: 10,
                        },
                    },

                },
                labelLine: {
                    normal: {
                        length: 30,
                        length2: 30,
                        lineStyle: {
                            // color: '#e6e6e6'
                        }
                    }
                },
                startAngle: -10, //起始角度，支持范围[0, 360]。
                clockwise: false, //饼图的扇区是否是顺时针排布。上述这两项配置主要是为了对齐3d的样式
                radius: ['50%', '50%'],
                center: ['50%', '51.7%'],
                data: dataArr,
                itemStyle: {
                    opacity: 0,
                },
                emphasis: {
                    disabled: true,
                    focus: 'none'
                },
            });
        }


        // // 补充一个透明的圆环，用于支撑高亮功能的近似实现。
        option.series.push({
            name: 'mouseoutSeries',
            type: 'surface',
            parametric: true,
            wireframe: {
                show: false,
            },
            itemStyle: {
                opacity: 0.1,
                color: 'rgba(101, 153, 164, 0.24)',
            },
            parametricEquation: {
                u: {
                    min: 0,
                    max: Math.PI * 2,
                    step: Math.PI / 20,
                },
                v: {
                    min: 0,
                    max: Math.PI,
                    step: Math.PI / 20,
                },
                x: function (u, v) {
                    return ((Math.sin(v) * Math.sin(u) + Math.sin(u)) / Math.PI) * 2;
                },
                y: function (u, v) {
                    return ((Math.sin(v) * Math.cos(u) + Math.cos(u)) / Math.PI) * 2;
                },
                z: function (u, v) {
                    return Math.cos(v) > 0 ? -5 : -7;
                },
            },
        });

        echarts.init(this.$el).setOption(option);


    },


}


// 生成扇形的曲面参数方程，用于 series-surface.parametricEquation
function getParametricEquation(startRatio, endRatio, isSelected, isHovered, k, h, i) {
    // 计算
    let midRatio = (startRatio + endRatio) / 2;

    let startRadian = startRatio * Math.PI * 2;
    let endRadian = endRatio * Math.PI * 2;
    let midRadian = midRatio * Math.PI * 2;

    // 如果只有一个扇形，则不实现选中效果。
    if (startRatio === 0 && endRatio === 1) {
        isSelected = false;
    }

    // 通过扇形内径/外径的值，换算出辅助参数 k（默认值 1/3）
    k = typeof k !== "undefined" ? k : 1 / 3;

    // 计算选中效果分别在 x 轴、y 轴方向上的位移（未选中，则位移均为 0）
    let offsetX = isSelected ? Math.cos(midRadian) * 0.3 : 0;
    let offsetY = isSelected ? Math.sin(midRadian) * 0.1 : 0;
    let offsetZ = i == 1 ? 2 : 0;
    // 计算高亮效果的放大比例（未高亮，则比例为 1）
    let hoverRate = isHovered ? 1.05 : 1.4;

    // 返回曲面参数方程
    return {
        u: {
            min: -Math.PI,
            max: Math.PI * 3,
            step: Math.PI / 32
        },

        v: {
            min: 0,
            max: Math.PI * 2,
            step: Math.PI / 20
        },

        x: function (u, v) {
            if (u < startRadian) {
                return (
                    offsetX +
                    Math.cos(startRadian) * (1 + Math.cos(v) * k) * hoverRate
                );
            }
            if (u > endRadian) {
                return (
                    offsetX + Math.cos(endRadian) * (1 + Math.cos(v) * k) * hoverRate
                );
            }
            return offsetX + Math.cos(u) * (1 + Math.cos(v) * k) * hoverRate;
        },

        y: function (u, v) {
            if (u < startRadian) {
                return (
                    offsetY +
                    Math.sin(startRadian) * (1 + Math.cos(v) * k) * hoverRate
                );
            }
            if (u > endRadian) {
                return (
                    offsetY + Math.sin(endRadian) * (1 + Math.cos(v) * k) * hoverRate
                );
            }
            return offsetY + Math.sin(u) * (1 + Math.cos(v) * k) * hoverRate;
        },

        z: function (u, v) {
            if (u < -Math.PI * 0.5) {
                return offsetZ + Math.sin(u);
            }
            if (u > Math.PI * 2.5) {
                return offsetZ + Math.sin(u);
            }
            // 调整扇形高度
            return offsetZ + (Math.sin(v) > 0 ? 0.1 * h : -1);
        }
    };
}

// 生成模拟 3D 饼图的配置项
function getPie3D(pieData, internalDiameterRatio) {
    let series = [];
    let sumValue = 0;
    let startValue = 0;
    let endValue = 0;
    let k =
        typeof internalDiameterRatio !== "undefined" ?
            (1 - internalDiameterRatio) / (1 + internalDiameterRatio) :
            1 / 3;

    // 为每一个饼图数据，生成一个 series-surface 配置
    for (let i = 0; i < pieData.length; i++) {
        sumValue += pieData[i].value;

        let seriesItem = {
            name: typeof pieData[i].name === "undefined" ?
                `series${i}` : pieData[i].name,
            type: "surface",
            parametric: true,
            wireframe: {
                show: false
            },
            pieData: pieData[i],
            pieStatus: {
                selected: false,
                hovered: false,
                k: k
            }
        };

        if (typeof pieData[i].itemStyle != "undefined") {
            let itemStyle = {};

            typeof pieData[i].itemStyle.color != "undefined" ?
                (itemStyle.color = pieData[i].itemStyle.color) :
                null;
            typeof pieData[i].itemStyle.opacity != "undefined" ?
                (itemStyle.opacity = pieData[i].itemStyle.opacity) :
                null;

            seriesItem.itemStyle = itemStyle;
        }
        series.push(seriesItem);
    }

    // 使用上一次遍历时，计算出的数据和 sumValue，调用 getParametricEquation 函数，
    // 向每个 series-surface 传入不同的参数方程 series-surface.parametricEquation，也就是实现每一个扇形。
    for (let i = 0; i < series.length; i++) {
        endValue = startValue + series[i].pieData.value;

        series[i].pieData.startRatio = startValue / sumValue;
        series[i].pieData.endRatio = endValue / sumValue;
        series[i].parametricEquation = getParametricEquation(
            series[i].pieData.startRatio,
            series[i].pieData.endRatio,
            true,
            false,
            k,
            // 调整扇形高度
            i === 0 ? 10 : 10,
            i
        );

        startValue = endValue;

    }






    // 准备待返回的配置项，把准备好的 legendData、series 传入。
    let obj = {
        tooltip: {
            show: true, // 显示tooltip
            axisPointer: {
                // 坐标轴指示器，坐标轴触发有效
                type: 'line' // 默认为直线，可选为：'line' | 'shadow'
            },
            formatter: function (params) {
                let htmlStr = `<div style="background-color:#000;color:#fff;"><p>${pieData[0].name}:${pieData[0].value} </p><p>${pieData[1].name}:${pieData[1].value}  </p></div>`

                return htmlStr
            },
            backgroundColor: "#000",
            borderColor: 'rgba(255,255,255,0)'
        },
        //animation: false,
        xAxis3D: {
            min: -1,
            max: 1
        },
        yAxis3D: {
            min: -1,
            max: 1
        },
        zAxis3D: {
            min: -1,
            max: 1
        },
        labelLine: {
            lineStyle: {
                color: '#fff',
            },
        },
        label: {
            position: 'outside',
        },
        grid3D: {
            show: false,
            boxHeight: 25,
            height: '100%',
            width: '100%',
            bottom: "50%",
            viewControl: {
                //3d效果可以放大、旋转等，请自己去查看官方配置
                // alpha: 20,
                // 饼块开始得角度
                beta: -10,
                // rotateSensitivity: 1,
                zoomSensitivity: 0,
                panSensitivity: 0,
                autoRotate: false,
                distance: 500,
                //   autoRotateSpeed: 5,
                //   autoRotateAfterStill: 10
            },
        },

        series: series
    };
    return obj;
}





// 传入数据生成 option 例如以下数据格式
const optionsData = [
    {
        name: "猪",
        value: 4256,
        itemStyle: {
            //   opacity: 0.5,
            color: "#2A71FF",
        },
    },

    {
        name: "鸡",
        value: 2356,
        itemStyle: {
            //   opacity: 0.5,
            color: "#00EDFE",
        },
    },
    {
        name: "牛",
        value: 2018,
        itemStyle: {
            //   opacity: 0.5,
            color: "#FEDB4B",
        },
    },
    {
        name: "鸭",
        value: 1998,
        itemStyle: {
            //   opacity: 0.5,
            color: "#FE7C2F",
        },
    },
];