<template>
  <div class="list-container">
    <vab-query-form>
      <el-form
        ref="form"
        :model="queryForm"
        :inline="true"
        @submit.native.prevent
      >
        <el-form-item>
          <el-input
            v-model.trim="queryBean.floorName"
            placeholder="楼盘名称"
            clearable
          />
        </el-form-item>
        <el-form-item>
          <el-button
            icon="el-icon-search"
            type="primary"
            native-type="submit"
            @click="handleQuery"
          >
            查询
          </el-button>
        </el-form-item>
      </el-form>
    </vab-query-form>
    <el-table
      ref="tableSort"
      v-loading="listLoading"
      :data="list"
      :element-loading-text="elementLoadingText"
      :height="height"
      @selection-change="setSelectRows"
      @sort-change="tableSortChange"
    >
      <el-table-column
        show-overflow-tooltip
        prop="floorName"
        label="楼盘名称"
        width="100px"
      ></el-table-column>
      <el-table-column
        show-overflow-tooltip
        label="开盘时间"
        prop="base.openingQuotation"
        width="110px"
      ></el-table-column>
      <el-table-column
        show-overflow-tooltip
        label="装修情况"
        prop="base.renovationCondition"
        width="100px"
      ></el-table-column>
      <el-table-column
        show-overflow-tooltip
        label="预售证"
        prop="base.preSaleCertificate"
      ></el-table-column>
      <el-table-column
        show-overflow-tooltip
        label="建筑类别"
        prop="base.buildingCategory"
        width="100px"
      ></el-table-column>
      <el-table-column
        show-overflow-tooltip
        label="物业类型"
        prop="base.propertyType"
        width="100px"
      ></el-table-column>
      <el-table-column
        show-overflow-tooltip
        label="售楼地址"
        prop="base.salesAddress"
      ></el-table-column>
      <el-table-column
        show-overflow-tooltip
        label="项目地址"
        prop="base.address"
      ></el-table-column>
      <el-table-column
        show-overflow-tooltip
        label="销售状态"
        prop="estateStatus"
        :formatter="formatterType"
        width="100px"
      ></el-table-column>
      <el-table-column
        show-overflow-tooltip
        label="项目名称"
        prop="base.projectName"
        width="100px"
      ></el-table-column>
      <el-table-column show-overflow-tooltip label="操作">
        <template #default="{ row }">
          <el-button
            type="primary"
            icon="el-icon-edit"
            @click="handleEdit(row)"
          ></el-button>
          <el-button
            type="primary"
            icon="el-icon-connection"
            @click="handleMapTree(row)"
          ></el-button>
          <el-button
            type="primary"
            icon="el-icon-set-up"
            @click="handleSet(row)"
          ></el-button>
          <el-button
            type="danger"
            icon="el-icon-delete"
            @click="handleDelete(row)"
          ></el-button>
        </template>
      </el-table-column>
    </el-table>
    <extra-info ref="set" @fetch-data="fetchData"></extra-info>
    <set-map-tree ref="tree" @fetch-data="fetchData"></set-map-tree>
    <el-pagination
      :background="background"
      :current-page="queryForm.pageNum"
      :layout="layout"
      :page-size="queryForm.pageSize"
      :total="total"
      @current-change="handleCurrentChange"
      @size-change="handleSizeChange"
    ></el-pagination>
  </div>
</template>
<script>
  import { fetchBuildingList } from '@/api/building'
  import ExtraInfo from './components/ExtraInfo.vue'
  import SetMapTree from './components/SetMapTree.vue'
  export default {
    name: 'BuildingList',
    components: { ExtraInfo, SetMapTree },
    filters: {
      statusFilter(status) {
        const statusMap = {
          published: 'success',
          draft: 'gray',
          deleted: 'danger',
        }
        return statusMap[status]
      },
    },
    data() {
      return {
        list: [],
        imageList: [],
        listLoading: false,
        layout: 'total, sizes, prev, pager, next, jumper',
        total: 0,
        background: true,
        selectRows: '',
        elementLoadingText: '正在加载...',
        queryForm: {
          pageNum: 1,
          pageSize: 10,
          queryBean: {},
        },
        queryBean: { floorName: '' },
      }
    },
    computed: {
      height() {
        return this.$baseTableHeight()
      },
    },
    created() {
      this.fetchData()
    },
    mounted() {},
    methods: {
      formatterType(row) {
        let type = row.estateStatus
        switch (type) {
          case '0':
            return '未开售'
          case '1':
            return '销售中'
          case '2':
            return '已售罄'
        }
      },
      //自定义maptree
      handleMapTree(row) {
        this.$refs['tree'].showEdit(row.floorId)
      },
      tableSortChange() {
        const imageList = []
        this.$refs.tableSort.tableData.forEach((item, index) => {
          imageList.push(item.img)
        })
        this.imageList = imageList
      },
      setSelectRows(val) {
        this.selectRows = val
      },
      handleEdit(row) {},
      handleSet(row) {
        this.$refs['set'].showEdit(row)
      },
      handleDelete(row) {
        if (row.floorId) {
          this.$baseConfirm('你确定要删除当前项吗', null, async () => {
            //TODO:删除操作
            // const { msg } = await doDelete({ ids: row.id })
            this.$baseMessage(msg, 'success')
            this.fetchData()
          })
        } else {
          this.$baseMessage('未选中任何行', 'error')
          return false
        }
      },
      handleSizeChange(val) {
        this.queryForm.pageSize = val
        this.fetchData()
      },
      handleCurrentChange(val) {
        this.queryForm.pageNum = val
        this.fetchData()
      },
      handleQuery() {
        this.queryForm.pageNum = 1
        if (this.queryBean.floorName == '') {
          this.queryForm.queryBean = {}
        } else {
          this.queryForm.queryBean = this.queryBean
        }
        this.fetchData()
      },
      async fetchData() {
        this.listLoading = true
        // const
        const { data } = await fetchBuildingList(this.queryForm)
        const { body, message } = data
        if (message == '成功') {
          const { data, totalSize } = body
          this.total = totalSize
          this.list = data
          this.$baseNotify('数据获取完毕！', '成功', 'success', 'top-right')
          console.log(data)
        }
        this.listLoading = false
      },
    },
  }
</script>
